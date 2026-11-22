import { test, expect, APIRequestContext } from '@playwright/test';
import 'dotenv/config';

const baseURL = process.env.BASE_URL!;


// Method 1: Generate Bearer Token
async function getBearerToken(request: APIRequestContext): Promise<string> {

    const response = await request.post(`${baseURL}/oauth_token.do`, {
        form: {
            grant_type: 'password',
            client_id: process.env.CLIENT_ID!,
            client_secret: process.env.CLIENT_SECRET!,
            username: process.env.API_USERNAME!,
            password: process.env.API_PASSWORD!
        }
    });

    expect(response.status()).toBe(200);

    const body = await response.json();

    expect(body.access_token).toBeTruthy();

    return body.access_token;
}

// Method 2: Create Incident
async function createIncident(request: APIRequestContext,token: string): Promise<string> {

    const response = await request.post(`${baseURL}/api/now/table/incident`,{
            headers: {
                Authorization: `Bearer ${token}`
            },
            data: {
                short_description: 'Playwright API Test',
                description: 'Created through Playwright automation'
            }
        }
    );

    expect(response.status()).toBe(201);

    const body = await response.json();

    const sysId = body.result.sys_id as string;

    expect(sysId).toBeTruthy();

    return sysId;
}

// Method 3: Get Incident
async function getIncident(request: APIRequestContext,token: string,sysId: string) {

    return await request.get(`${baseURL}/api/now/table/incident/${sysId}`,
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );
}

// Method 4: Update Incident
async function updateIncident(request: APIRequestContext,token: string,sysId: string) {

    return await request.patch(`${baseURL}/api/now/table/incident/${sysId}`,
        {
            headers: {
                Authorization: `Bearer ${token}`
            },
            data: {
                short_description: 'Updated using Playwright'
            }
        }
    );
}

// Method 5: Delete Incident
async function deleteIncident(request: APIRequestContext,token: string,sysId: string) {

    return await request.delete(`${baseURL}/api/now/table/incident/${sysId}`,
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );
}

// Test cases
test.describe('ServiceNow Incident API', () => {

    test.describe.configure({ mode: 'parallel' });

    let token: string;
    let incidentId: string;

    test.beforeEach(async ({ request }) => {

        // Generate token for each test
        token = await getBearerToken(request);

        // Create independent incident for each test
        incidentId = await createIncident(request, token);
    });

    test('POST - Create Incident', async ({ request }) => {

        // Incident already created in beforeEach
        expect(incidentId).toBeTruthy();

        console.log('Created Incident:', incidentId);
    });

    test('GET - Fetch Incident', async ({ request }) => {

        const response = await getIncident(request, token, incidentId);

        expect(response.status()).toBe(200);

        const body = await response.json();

        expect(body.result.sys_id).toBe(incidentId);
    });

    test('PATCH - Update Incident', async ({ request }) => {

        const response = await updateIncident(request, token, incidentId);

        expect(response.status()).toBe(200);

        const body = await response.json();

        expect(body.result.short_description).toBe('Updated using Playwright');
    });

    test('DELETE - Delete Incident', async ({ request }) => {

        const response = await deleteIncident(request, token, incidentId);

        expect(response.status()).toBe(204);

        // Verify incident is deleted
        const getResponse = await getIncident(request, token, incidentId);

        expect(getResponse.status()).toBe(404);
    });

    test.afterEach(async ({ request }) => {

        // Cleanup remaining incidents
        if (token && incidentId) {
            const response = await deleteIncident(request, token, incidentId);

            // 204 = deleted, 404 = already deleted
            expect([204, 404]).toContain(response.status());
        }
    });

});